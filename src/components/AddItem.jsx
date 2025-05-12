import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import TodoContext from "../context/MainContext";
import axios from "axios";

const AddItem = () => {
  const { todos, setTodos, getAllTodos } = useContext(TodoContext);
  const [input, setInput] = useState({
    name: "",
  });
  useEffect(() => {
    getAllTodos();
  }, []);

  const handleAddItems = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:8000/todos", input);
    getAllTodos();
    setInput({ name: "" });
  };

  const handleDeleteItem = async (id) => {
    await axios.delete(`http://localhost:8000/todos/${id}`);
    const remainingItems = todos.filter((item) => {
      return item.id !== id;
    });
    setTodos(remainingItems);
  };
  return (
    <>
      <section class="vh-100" style={{ background: "#eee" }}>
        <div class="container py-5 h-100">
          <div class="row d-flex justify-cotent-center align-items-center h-100">
            <div class="col col-lg-9 col-xl-7">
              <div class="card rounded-3">
                <div class="card-body p-4">
                  <h4 class="text-center my-3 pb-3">Todo List App</h4>
                  <form
                    onSubmit={handleAddItems}
                    class="row row-cols-lg-auto g-3 justify-content-center align-items-center mb-4 pb-2"
                  >
                    <div class="col-12">
                      <div class="form-outline">
                        <input
                          name="name"
                          value={input.name}
                          type="text"
                          placeholder="Enter a Task"
                          class="form-control"
                          onChange={(e) =>
                            setInput({
                              ...input,
                              [e.target.name]: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <div class="col-12">
                      <button type="submit" class="btn btn-primary">
                        Add Item
                      </button>
                    </div>
                  </form>

                  <table class="table mb-4">
                    <thead>
                      <tr>
                        <th scope="col">No.</th>
                        <th scope="col">Todo items</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.keys(todos).length > 0 ? (
                        todos.map((item) => {
                          return (
                            <tr>
                              <th scope="row">{item.id}</th>
                              <td>{item.name}</td>
                              <td>
                                <Link to={`/edit/${item.id}`}>
                                  <button type="submit" class="btn btn-primary">
                                    Edit
                                  </button>
                                </Link>
                                <button
                                  onClick={() => {
                                    handleDeleteItem(item.id);
                                  }}
                                  type="submit"
                                  class="btn btn-danger ms-1"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td>No Todos Found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AddItem;
