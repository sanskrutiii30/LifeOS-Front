import {useEffect,useState,useCallback} from "react"
import api from "../api/api"
import{useNavigate} from "react-router-dom"


function Dashboard(){

    const [tasks,setTasks] =useState([]);
    const [title,setTitle] = useState([]);
    const [aiInput,setAiInput] = useState([]);
    const[priority,setPriority]= useState([]);

    const navigate = useNavigate();

        const fetchTasks = useCallback(async () => {
            try {
                const res = await api.get("/tasks");

                const data = res.data.task;

                if (Array.isArray(data)) {
                    setTasks(data);
                } else {
                    setTasks([]);
                }
                console.log(res.data);                              
            } catch (error) {
                console.error("error : ",error.response?.data)
            }
        },[]);

         useEffect(()=>{
        fetchTasks();}
        ,[fetchTasks]);

        const createTasks = async() =>{
            try {
                await api.post("/tasks",{title,priority});
                setTitle("");
                setPriority("");
                alert("Task Added")
                fetchTasks();   
            } catch (error) {
                console.error(error);
            }
        }

        const createAiTask = async() =>{
            try {
                await api.post("/ai/create",{input : aiInput})
                setAiInput("");
                 alert("AI Task Added")
                fetchTasks();
            } catch (error) {
                console.error(error);
            }
        }

        const logOut = ()=>{
            localStorage.removeItem("token")
            alert("user logout successful");
            navigate("/login")
        }

        const markDone = async (id,title) =>{
            await api.put(`/tasks/${id}`,{
                title : title,
                status : "Completed"
            });
            fetchTasks();
        }

        const deleteTask = async (id)=>{
            await api.delete(`/tasks/${id}`);
            alert("Task deleted");
            fetchTasks();
        }

        return (
            <div>

            <button onClick={logOut}>Logout</button>

            <h2>Dashboard</h2>
            {Array.isArray(tasks) && tasks.map((task) => (
                <div key={task.id} style={{border: "1px solid #ccc", padding: "10px",margin: "10px 0",borderRadius: "5px"}}>
                <p><b>{task.title}</b></p>
                <p>Priority: {task.priority}</p>
                <p>Status: {task.status}</p>
                <button onClick={() => markDone(task.id,task.title)}>Mark Done</button>
                <button onClick={() => deleteTask(task.id)}>Delete Task</button>
                </div>
            ))}

            

            <h3>Create Task</h3>

            <input placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}/>

            <input placeholder="Priority"
            value={priority}
            onChange={(e)=>setPriority(e.target.value)}/>

            <button onClick={createTasks}>Create Task</button>

            <h4>Create Ai Task</h4>

            <input placeholder="Type task like: prepare for interview next week"
            value={aiInput}
            onChange={(e)=>setAiInput(e.target.value)}/>

            <button onClick={createAiTask}>Create Ai Task</button>
            </div>
        );
    }

    export default Dashboard;
    