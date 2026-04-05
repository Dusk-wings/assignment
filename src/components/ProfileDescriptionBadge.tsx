'use client'
import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'
import { Badge } from './ui/badge'

function ProfileDescriptionBadge() {
    const role = useSelector((state: RootState) => state.role.role);
    return (
        <>
            {role == 'admin' && <Badge variant="default">Admin</Badge>}
            {role == 'viewer' && <Badge variant="secondary">Viewer</Badge>}
        </>
    )
}

export default ProfileDescriptionBadge