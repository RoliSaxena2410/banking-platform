import "./global.css"

export const metadata = {
    title:  "Pravora",
    description: "A modern digital banking platform"
}
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;}>)
{
    return (
        <html lang="en">
            <body>
                {children}
            </body>
        </html>
    )
}