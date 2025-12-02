import React, { useEffect, useState } from 'react'
import styles from "./AdminHome.module.css"
import axios from 'axios'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

const District = () => {
  const [district, setDistrict] = useState("");
  const [districtDatas, setDistrictDatas] = useState([]);
  const [districtEditId, setDistrictEditId] = useState(null);

  // Reset form
  const click = () => {
    setDistrict("");
    setDistrictEditId(null);
  };

  // Save / Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { DistrictName: district };

    try {
      if (districtEditId === null) {
        // CREATE
        await axios.post("http://localhost:5000/admin/district", data);
      } else {
        // UPDATE
        await axios.put(`http://localhost:5000/admin/district/${districtEditId}`, data);
      }
      setDistrict("");
      setDistrictEditId(null);
      fetchDistrict();
    } catch (err) {
      console.error("Error saving/updating district:", err);
    }
  };

  // Fetch all districts
  const fetchDistrict = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/district");
      setDistrictDatas(res.data);
    } catch (err) {
      console.error("Error fetching districts", err);
    }
  };

  useEffect(() => {
    fetchDistrict();
  }, []);

  // Delete district
  const handleDelete = async (ID) => {
    try {
      const res = await axios.delete(`http://localhost:5000/admin/district/${ID}`);
      setDistrictDatas(res.data);
    } catch (err) {
      console.error("Error deleting district", err);
    }
  };

  // Fetch single district by ID for editing
  const handleEdit = (id) => {
    axios.get(`http://localhost:5000/admin/districtById/${id}`)
      .then((res) => {
        const result = res.data.district;
        setDistrictEditId(result._id);        // store ID
        setDistrict(result.DistrictName);     // prefill input field
      })
      .catch((err) => {
        console.error("Error fetching district by ID:", err);
      });
  };

  return (
    <div>
      <div className={styles.sellertxt}> District </div>
      <div className={styles.mainbox1}>
        <div>
          <input
            type='text'
            placeholder='Add District'
            className={styles.District}
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
          />
        </div>

        <div className={styles.btnflex}>
          <button className={styles.savebtn} onClick={handleSubmit}>
            {districtEditId ? "Update" : "Save"}
          </button>
          <button className={styles.cancelbtn} onClick={click}>Cancel</button>
        </div>

        <div className={styles.Districtview}>
          <TableContainer>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'white' }}>ID</TableCell>
                  <TableCell sx={{ color: 'white' }}>District Name</TableCell>
                  <TableCell sx={{ color: 'white' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {districtDatas.map((row, index) => (
                  <TableRow key={row._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}>{row.DistrictName}</TableCell>
                    <TableCell sx={{ color: 'white' }}>
                      <IconButton sx={{ color: "white" }} onClick={() => handleDelete(row._id)}>
                        <DeleteIcon />
                      </IconButton>
                      <IconButton sx={{ color: "white" }} onClick={() => handleEdit(row._id)}>
                        <EditIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
    </div>
  )
}

export default District;
