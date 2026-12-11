import { Link, useLoaderData } from "react-router-dom"
import type { ItemInterface } from "../interfaces"

const DashBoardPage = () => {
  const data = useLoaderData<ItemInterface[]>()
  console.log(data)
  return (
    <div>
      <Link to="/dashboard/add">ADD NEW PRODUCT</Link>

      <table>
            <thead>
                <tr>
                    <th>id</th>
                    <th>image</th>
                    <th>name</th>
                    <th>price</th>
                    <th>action</th>
                </tr>
            </thead>
            <tbody>
                {data.map(item => {
                    return (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td><img src={item.image} alt="" width="250px" /></td>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                            <td>
                                <Link to={`/dashboard/edit/${item.id}`}>edit</Link>
                                <button>delete</button>
                            </td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    </div>
  )
}

export default DashBoardPage
