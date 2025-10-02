import * as React from 'react';

export default function Tile(){
    return(
        <div>
            MenuItem
        </div>
    )
}

export function ActiveTile(){
    return(
        <div className='active-tile'>
            MenuItem
            <span className="active"></span>
        </div>
    )
}