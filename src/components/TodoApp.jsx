import React, { useState, useEffect } from "react";

function TodoApp() {
    //Estado de la lista
    const [todos, setTodos] = useState([]);

    //Manejar el estado del texto de cada nueva tarea

    const [newTodoText, setNewTodoText] = useState('');


    //1. Utilizando useEffect para cargar las tareas almacenadas en el Local Storage. Este efecto se realiza una sola vez al cargar la aplicacion

    useEffect(() => {
        console.log('Cargando las tareas desde el Local Storage');
        try {
            const storedTodos = localStorage.getItem('todos');
            console.log("Contenido en localStorage:", storedTodos);
            if (storedTodos) {
                setTodos(JSON.parse(storedTodos));
            }
        } catch (error) {
            console.error("Error al cargar los datos: ", error);
        }

    }, []); //Con esto nos aseguramos que solo se ejecute una vez al montar el componente

    // Utilizar useEffect para guardar las tareas en el Local Storage cada vez que se escribe una nueva tarea

    useEffect(() => {
        console.log('Guardando en LocalStorage...', todos);
        try {
            localStorage.setItem('todos', JSON.stringify(todos));
        } catch (error) {
            console.log('Error al guardar tareas en el Local Storage: ', error);
        }
    }, [todos]); // De esta manera nos aseguramos que se reejecute cuando 'todos' cambie

    const addTodo = (e) => {
        e.preventDefault();
        if (newTodoText.trim() === '') {
            alert(' Por favor, escribe una tarea. !');
            return;
        }
        const newTodo = {
            id: Date.now(),
            text: newTodoText.trim(),
            completed: false,
        };
        setTodos(prevTodos => [...prevTodos, newTodo]); //Añadir una nueva tarea a 'todos' a traves de la variable de estado
        setNewTodoText(''); //Limpiamos el input
    }

    //Funcion para marcar si una tarea esta completa
    const toggleTodo = (id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    };

    return (
        <div>
            <h1>Lista de Tareas</h1>
            <form onSubmit={addTodo}>
                <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="Añadir nueva tarea"
                />
                <button type="submit">Añadir</button>
            </form>

            <ul>
                {todos.length === 0 ? (
                    <p>No hay tareas. Añade una tarea. !</p>
                ) : (
                    todos.map(todo => (
                        <li
                            key={todo.id}
                        >
                            <div>
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => toggleTodo(todo.id)}
                                />

                                <span className={todo.completed ? 'completed' : ''}>{todo.text}</span>

                            </div>
                            <button className="Eliminar"
                                onClick={() => deleteTodo(todo.id)}
                            >Eliminar</button>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}

export default TodoApp;