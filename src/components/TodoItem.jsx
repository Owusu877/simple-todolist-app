import styles from './todoitem.module.css'
export default function TodoItem ({item, todos, setTodos}) {

    function handleDelete () {
        console.log(item + ' Will be deleted')
        setTodos(todos.filter((todo) => todo !== item))
        
    }

    function hanldeClick () {
        console.log(item.name + " clicked")
    }
    return (
        <>
        <div className={styles.item}> 
            <div className={styles.itemName}>
                <span onClick={hanldeClick}>
                    {item.name}
                </span> 
            
            <span>
                <button 
                className={styles.deleteButton}
                onClick={handleDelete}> x </button>
            </span>
            </div>
            
            <hr className={styles.line}/>
        </div>
        </>
    )
};