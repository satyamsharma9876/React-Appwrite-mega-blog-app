import React from 'react'

function Container({children}) {
 
    return <div className = 'w-full max-w-7xl mx-auto px-4'>{children}</div>;
 
}

export default Container

//content ko proper width, center alignment, aur padding dena taaki har page consistent lage.
