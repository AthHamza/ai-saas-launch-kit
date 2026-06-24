/**
 * LaunchKit Supabase Client Connection Setup
 * 
 * =========================================================================
 * 🛠️ SUPABASE MIGRATION GUIDE
 * =========================================================================
 * To transition from this simulated local mock to a live Supabase client:
 * 
 * 1. INSTALL PACKAGES:
 *    Run the following command in your terminal:
 *    `npm install @supabase/supabase-js`
 * 
 * 2. CONFIGURING ENVIRONMENT VARIABLES:
 *    In your `.env.local` file, set up the following keys:
 *    - `NEXT_PUBLIC_SUPABASE_URL`: Replace with your live project endpoint (e.g. `https://your-project.supabase.co`)
 *    - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Replace with your public anonymous key found in your project API settings.
 * 
 * 3. UPDATE INSTANTIATION:
 *    Import the official initialization method and swap this mock client instance:
 *    ```ts
 *    import { createClient } from '@supabase/supabase-js';
 *    
 *    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
 *    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
 *    
 *    export const supabase = createClient(supabaseUrl, supabaseAnonKey);
 *    ```
 */

/**
 * Type contract for the simulated Supabase client.
 * Models a subset of the fluent API chain pattern of the official SDK.
 */
export interface SupabaseClientMock {
  from: (table: string) => {
    select: (columns?: string) => Promise<{ data: any[] | null; error: any }>;
    insert: (values: any) => Promise<{ data: any; error: any }>;
    update: (values: any) => Promise<{ data: any; error: any }>;
    delete: () => Promise<{ data: any; error: any }>;
  };
}

// Retrieve endpoints from process env. Fall back to placeholders if undefined.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-url.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

/**
 * Standard Supabase client instance mock.
 * Performs database query simulation and logs telemetry calls to the dev terminal.
 */
export const supabase = {
  from: (table: string) => {
    console.log(`[Supabase Client] Querying table: "${table}" at url: ${supabaseUrl}`);
    return {
      /**
       * Simulates selecting rows from a database table.
       * @param columns Target columns to filter
       * @returns Promise resolving to a mocked array of rows
       */
      select: async (columns = "*") => {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({
              data: [
                { id: "1", name: "Mock Row 1", created_at: new Date().toISOString() },
                { id: "2", name: "Mock Row 2", created_at: new Date().toISOString() },
              ],
              error: null,
            });
          }, 300); // 300ms simulated database roundtrip delay
        });
      },
      /**
       * Simulates inserting rows into a database table.
       * @param values Record attributes payload
       */
      insert: async (values: any) => {
        return { data: values, error: null };
      },
      /**
       * Simulates updating records matching query criteria.
       * @param values Fields to modify
       */
      update: async (values: any) => {
        return { data: values, error: null };
      },
      /**
       * Simulates row deletion.
       */
      delete: async () => {
        return { data: { success: true }, error: null };
      },
    };
  },
};

export default supabase;
