export function TokensGallery() {
    return (
        <section className='flex flex-col gap-8 p-8'>
            <h2>Kolory</h2>
            <div className='flex flex-wrap gap-4'>
                <div className='flex flex-col gap-1'>
                <div className='size-16 rounded-lg border border-border bg-primary' />
                <span className='text-sm'>primary</span>
            </div>
            {/* ...kolejne kolory... */}
            </div>
            <h2>Tekst</h2>
            <p className='text-h1'>Nagłówek H1</p>
            <p className='text-body'>Tekst body</p>
            <h2>Promienie i cienie</h2>
            <div className='size-24 rounded-card bg-surface shadow-card' />
        </section>
    )
}