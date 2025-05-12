import React, { useEffect, useState, useContext } from "react";
import TodoContext from "../context/MainContext";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
const EditItem = () => {
  const { getAllTodos } = useContext(TodoContext);
  const navigate = useNavigate();
  const { id } = useParams();
  const [input, setInput] = useState({
    name: "",
  });

  useEffect(() => {
    const getSingleItem = async () => {
      const response = await axios.get(`http://localhost:8000/todos/${id}`);
      console.log("Response", response);
      setInput(response.data);
    };
    getSingleItem();
  }, [id]);

  const handleUpdateItem = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8000/todos/${id}`, input);
    getAllTodos();
    navigate("/");
  };

  return (
    <>
      <section class="vh-100" style={{ background: "#eee" }}>
        <div class="container py-5 h-100">
          <div class="row d-flex justify-cotent-center align-items-center h-100">
            <div class="">
              <div class="card rounded-3">
                <div class="card-body p-4">
                  <h4 class="text-center my-3 pb-3">Todo List App</h4>
                  <form
                    onSubmit={handleUpdateItem}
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
                        Update Item
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EditItem;
