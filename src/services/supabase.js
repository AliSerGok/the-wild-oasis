
import { createClient } from '@supabase/supabase-js'
export const supabaseUrl = 'https://jjuomdhdsvtrfusgfqjw.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpqdW9tZGhkc3Z0cmZ1c2dmcWp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5NTA5NzMsImV4cCI6MjA3MTUyNjk3M30.9MD9sxj-MleytywWFRgKxxMIW3hXUXBtphihymY2OKo'
const supabase = createClient(supabaseUrl, supabaseKey)
export default supabase