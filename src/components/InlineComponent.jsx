import '../css/style.css'
export default function InlineComponent() {
    const header = {
            color: "blue",
            fontSize: "60px" 
        }
        
    return (
        <>
        
            {/* INLINE STYLING */}
            <h2 style={header} >
                Inline Components 
            </h2>

            {/* STYLE SHEET  */}
            <h2 className='header'>
                Style Sheet Components 
            </h2>

        </>
    )
}