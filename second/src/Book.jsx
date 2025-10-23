import React from 'react'

function Book(props) {
    const style = {
        fontSize: props.book.likes > 100 ? "30px" : "16px",
        backgroundColor: props.book.onshelf ? "lightyellow" : "red",
        padding: "10px",
        margin: "10px",
        borderRadius: "8px"
    };

    return (
        <div style={style}>
            <h3>שם הספר:</h3>
            <p>{props.book.title}</p>
            <h3>שם הסופר:</h3>
            <p>{props.book.author}</p>
            <h3> מספר סידורי:</h3>
            <p>{props.index}</p>
            <h3>לייקים:</h3>
            <p>{props.book.likes}</p>
        </div>
    )
}
export default Book;