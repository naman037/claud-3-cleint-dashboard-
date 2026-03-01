'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createOrder(formData: FormData) {
    try {
        const supabase = await createClient()
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
            console.error("Missing NEXT_PUBLIC_SUPABASE_URL")
            throw new Error("Missing Supabase URL. Please restart the Next.js dev server.")
        }

        const { data: { user }, error: authError } = await supabase.auth.getUser()

        if (authError || !user) {
            console.error("Auth error in action:", authError)
            throw new Error("Authentication failed or you are not logged in.")
        }

        const title = formData.get('title') as string
        const contentType = formData.get('contentType') as string
        const wordCount = formData.get('wordCount') as string
        const tone = formData.get('tone') as string
        const audience = formData.get('audience') as string
        let brief = formData.get('brief') as string

        const seoTuning = formData.get('seoTuning') === 'on'
        const expressDelivery = formData.get('expressDelivery') === 'on'
        const socialAssets = formData.get('socialAssets') === 'on'

        const addons = []
        if (seoTuning) addons.push("SEO Optimization")
        if (expressDelivery) addons.push("Express 24h Delivery")
        if (socialAssets) addons.push("Social Media Assets inclusion")

        if (addons.length > 0) {
            brief += "\n\n--- Requested Add-ons ---\n" + addons.join("\n")
        }

        const orderId = `ORD-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`

        const { error } = await supabase
            .from('orders')
            .insert({
                id: orderId,
                user_id: user.id,
                title,
                content_type: contentType,
                word_count: wordCount,
                tone,
                audience,
                brief,
                status: 'Pending',
                progress: 0
            })

        if (error) {
            console.error("Database insert error:", error)
            redirect('/dashboard/orders/new?error=Database Error: ' + error.message)
        }
    } catch (e: any) {
        console.error("Caught error in createOrder:", e)
        if (e.message && e.message === "NEXT_REDIRECT") {
            throw e; // Let Next.js handle redirects 
        }
        redirect('/dashboard/orders/new?error=' + encodeURIComponent(e.message || "Unknown error"))
    }

    revalidatePath('/dashboard/orders')
    redirect('/dashboard/orders')
}
