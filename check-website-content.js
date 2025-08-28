require('dotenv').config({ path: './env.local' });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('🔍 Checking website_content table...');
console.log('URL:', supabaseUrl);
console.log('Key:', supabaseKey ? '✅ Present' : '❌ Missing');

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkWebsiteContent() {
  console.log('\n📊 Checking website_content table contents...\n');

  try {
    // Get ALL content from website_content table
    const { data, error } = await supabase
      .from('website_content')
      .select('*')
      .order('key', { ascending: true });
    
    if (error) {
      console.log('❌ Error:', error.message);
    } else {
      console.log(`✅ Found ${data?.length || 0} entries in website_content:`);
      console.log('');
      
      if (data && data.length > 0) {
        data.forEach((item, index) => {
          console.log(`${index + 1}. Key: "${item.key}"`);
          console.log(`   Value: "${item.value}"`);
          console.log(`   Page: "${item.page}"`);
          console.log(`   Link: ${item.link || 'null'}`);
          console.log('');
        });
      } else {
        console.log('No content found in website_content table');
      }
    }
  } catch (err) {
    console.log('❌ Exception:', err.message);
  }

  // Also check what other content tables might exist
  console.log('\n🔍 Checking for other content tables...');
  
  const tablesToCheck = [
    'content',
    'pages', 
    'sections',
    'site_content',
    'texts',
    'translations'
  ];

  for (const tableName of tablesToCheck) {
    try {
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .limit(1);
      
      if (error && error.code === '42P01') {
        // Table doesn't exist
        console.log(`❌ Table "${tableName}" does not exist`);
      } else if (error) {
        console.log(`❌ Error checking "${tableName}":`, error.message);
      } else {
        console.log(`✅ Table "${tableName}" exists with ${data?.length || 0} rows`);
      }
    } catch (err) {
      console.log(`❌ Exception checking "${tableName}":`, err.message);
    }
  }
}

checkWebsiteContent().catch(console.error);
