/* function UserList({users})
{
    return (
        <div className="user-list">
            <ul>
            {
            users.map(user => (<ul key = {user.isOnline}>
                <p>ID: {user.id}</p>
                <p>ФИО: {user.fullName}</p> 
                <p>Логин: {user.login}</p> 
                <p>Почта: {user.email}</p>
                <p>Пол: {user.male}</p>
                <p>Пароль: {user.pass}</p>
                <p>Город: {user.city}</p>
                <p>В сети: {user.isOnline ? "Онлайн" : "Оффлайн"}</p> 
                </ul>))
            }
            </ul>
            </div>
    );

}

export default UserList; */



// доп. функция, которая формирует таблицу пользователей 
function UserTable({ users })
{
    return (
        <table className="user-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>ФИО</th>
                    <th>Логин</th>
                    <th>Почта</th>
                    <th>Пол</th>
                    <th>Пароль</th>
                    <th>Город</th>
                    <th>В сети</th>
                </tr>
            </thead>
            <tbody>
                {users.map(user => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.fullName}</td>
                        <td>{user.login}</td>
                        <td>{user.email}</td>
                        <td>{user.male}</td>
                        <td>{user.pass}</td>
                        <td>{user.city}</td>
                        <td>{user.isOnline ? "Онлайн" : "Оффлайн"}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

// функция, которая вызывает доп. функцию с разными массивами пользователей (отсортированных по разным критериям) 
function UserList({ users })
{    
    const users_begin = users;  // пользователи БЕЗ сортировки 

    // сортировка по онлайну 
    const users_online = [...users].sort((a, b) => b.isOnline - a.isOnline);  // сначала онлайн, потом оффлайн  

    // сортировка по алфавиту 
    const users_alphabet = [...users].sort((a, b) => a.fullName.localeCompare(b.fullName));  // по ФИО 

    return (
        <div className="user-list">
            <h2>Список пользователей (без сортировки - т.е. исходный список):</h2>
            <UserTable users={users_begin} />

            <h2>Список пользователей (по онлайну):</h2>
            <UserTable users={users_online} />

            <h2>Список пользователей (по алфавиту):</h2>
            <UserTable users={users_alphabet} />
        </div>
    );
}

export default UserList;