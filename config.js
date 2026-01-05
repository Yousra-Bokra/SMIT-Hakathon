import {createClient} from "https://esm.sh/@supabase/supabase-js@2" 
console.log(createClient);

const supabaseUrl = "https://peuzresauedlpvamhkdx.supabase.co"

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBldXpyZXNhdWVkbHB2YW1oa2R4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYwMzkwNDMsImV4cCI6MjA4MTYxNTA0M30.lL237qndDHVf4s7uF931ho-N162SiWiQfuYgsNqDkkg"

const supabase = createClient(supabaseUrl,supabaseKey);
console.log(supabase);


export default supabase;