import React from 'react'
import { Card, CardHeader, CardTitle, CardContent } from './ui/card'

interface Props {
    title: string;
    value: string;
    description?: string;
}

function SummaryCard({ title, value, description }: Props) {
    return (
        <Card className='md:gap-4 gap-1 max-lg:last:col-span-full'>
            <CardHeader>
                <CardTitle className='md:text-base text-sm'>{title}</CardTitle>
            </CardHeader>
            <CardContent className='flex flex-col gap-2'>
                <h2 className='font-heading text-xl font-bold'>{value}</h2>
                {description && < p className='text-muted-foreground'>{description}</p>}
            </CardContent>
        </Card >
    )
}

export default SummaryCard