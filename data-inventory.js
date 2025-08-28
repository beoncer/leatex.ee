const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: './env.example' });

// Supabase configuration
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials in env.example');
  process.exit(1);
}

// Create Supabase client with service role key for schema introspection
const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function getDataInventory() {
  console.log('🔍 Connecting to Supabase and analyzing schema...\n');
  
  try {
    // 1. Get all tables
    console.log('📊 Analyzing database tables...');
    const { data: tables, error: tablesError } = await supabase
      .from('information_schema.tables')
      .select('table_name, table_type')
      .eq('table_schema', 'public')
      .order('table_name');
    
    if (tablesError) {
      console.error('Error fetching tables:', tablesError);
      return;
    }

    console.log(`Found ${tables.length} tables in public schema:\n`);
    
    const tableNames = tables.map(t => t.table_name).filter(name => !name.startsWith('pg_'));
    
    // 2. Get detailed table information
    const tableDetails = [];
    for (const tableName of tableNames) {
      console.log(`📋 Analyzing table: ${tableName}`);
      
      // Get columns
      const { data: columns, error: columnsError } = await supabase
        .from('information_schema.columns')
        .select('column_name, data_type, is_nullable, column_default, character_maximum_length')
        .eq('table_schema', 'public')
        .eq('table_name', tableName)
        .order('ordinal_position');
      
      if (columnsError) {
        console.error(`Error fetching columns for ${tableName}:`, columnsError);
        continue;
      }
      
      // Get primary keys
      const { data: primaryKeys, error: pkError } = await supabase
        .from('information_schema.key_column_usage')
        .select('column_name')
        .eq('table_schema', 'public')
        .eq('table_name', tableName)
        .eq('constraint_name', `${tableName}_pkey`);
      
      // Get foreign keys
      const { data: foreignKeys, error: fkError } = await supabase
        .from('information_schema.key_column_usage')
        .select(`
          column_name,
          constraint_name,
          referenced_table_name,
          referenced_column_name
        `)
        .eq('table_schema', 'public')
        .eq('table_name', tableName)
        .neq('constraint_name', `${tableName}_pkey`);
      
      // Get row count
      const { count, error: countError } = await supabase
        .from(tableName)
        .select('*', { count: 'exact', head: true });
      
      const tableInfo = {
        name: tableName,
        columns: columns.map(col => ({
          name: col.column_name,
          type: col.data_type,
          nullable: col.is_nullable === 'YES',
          default: col.column_default,
          maxLength: col.character_maximum_length
        })),
        primaryKey: primaryKeys?.[0]?.column_name || null,
        foreignKeys: foreignKeys || [],
        rowCount: countError ? 'Error getting count' : count
      };
      
      tableDetails.push(tableInfo);
    }
    
    // 3. Get enums
    console.log('\n🔤 Analyzing enums...');
    const { data: enums, error: enumsError } = await supabase
      .from('information_schema.columns')
      .select('table_name, column_name, data_type')
      .eq('table_schema', 'public')
      .like('data_type', 'USER-DEFINED');
    
    // 4. Get storage buckets
    console.log('\n🗂️ Analyzing storage buckets...');
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    // 5. Get RLS policies
    console.log('\n🔒 Analyzing Row Level Security...');
    const { data: policies, error: policiesError } = await supabase
      .from('pg_policies')
      .select('schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check');
    
    // 6. Generate TypeScript types
    console.log('\n📝 Generating TypeScript types...');
    const typescriptTypes = generateTypeScriptTypes(tableDetails);
    
    // 7. Create comprehensive inventory document
    const inventory = {
      summary: {
        totalTables: tableDetails.length,
        totalColumns: tableDetails.reduce((sum, table) => sum + table.columns.length, 0),
        tablesWithRLS: policies?.filter(p => p.schemaname === 'public').map(p => p.tablename) || [],
        storageBuckets: buckets?.length || 0
      },
      tables: tableDetails,
      enums: enums || [],
      storage: buckets || [],
      rlsPolicies: policies?.filter(p => p.schemaname === 'public') || [],
      typescriptTypes
    };
    
    // 8. Save inventory to file
    const fs = require('fs');
    fs.writeFileSync('data-inventory.json', JSON.stringify(inventory, null, 2));
    fs.writeFileSync('types.ts', typescriptTypes);
    
    console.log('\n✅ Data inventory completed!');
    console.log('📁 Files created:');
    console.log('  - data-inventory.json (complete inventory)');
    console.log('  - types.ts (TypeScript types)');
    
    // Print summary
    console.log('\n📊 INVENTORY SUMMARY:');
    console.log(`  Tables: ${inventory.summary.totalTables}`);
    console.log(`  Columns: ${inventory.summary.totalColumns}`);
    console.log(`  Tables with RLS: ${inventory.summary.tablesWithRLS.length}`);
    console.log(`  Storage buckets: ${inventory.summary.storageBuckets}`);
    
    // Print table names
    console.log('\n📋 TABLES FOUND:');
    tableDetails.forEach(table => {
      console.log(`  - ${table.name} (${table.rowCount} rows)`);
    });
    
  } catch (error) {
    console.error('❌ Error during inventory:', error);
  }
}

function generateTypeScriptTypes(tables) {
  let types = '// Auto-generated TypeScript types from Supabase schema\n\n';
  
  tables.forEach(table => {
    types += `export interface ${table.name.charAt(0).toUpperCase() + table.name.slice(1)} {\n`;
    
    table.columns.forEach(column => {
      const nullable = column.nullable ? '?' : '';
      const type = mapPostgresTypeToTypeScript(column.type);
      types += `  ${column.name}${nullable}: ${type};\n`;
    });
    
    types += '}\n\n';
  });
  
  return types;
}

function mapPostgresTypeToTypeScript(postgresType) {
  const typeMap = {
    'integer': 'number',
    'bigint': 'number',
    'smallint': 'number',
    'numeric': 'number',
    'decimal': 'number',
    'real': 'number',
    'double precision': 'number',
    'text': 'string',
    'character varying': 'string',
    'varchar': 'string',
    'character': 'string',
    'char': 'string',
    'boolean': 'boolean',
    'date': 'string',
    'timestamp without time zone': 'string',
    'timestamp with time zone': 'string',
    'time without time zone': 'string',
    'time with time zone': 'string',
    'json': 'any',
    'jsonb': 'any',
    'uuid': 'string',
    'bytea': 'string'
  };
  
  return typeMap[postgresType.toLowerCase()] || 'any';
}

// Run the inventory
getDataInventory();
