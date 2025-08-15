import React from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Box } from "@mui/material";

// Sample data
const equipmentData = [
    {
        id: 1,
        category: "AIR COMPRESSOR",
        manufacturer: "XCMG",
        model: "XE210i",
        year: "02-09-2024",
        description: "ww",
        equipments: "3",
        unit: "Months",
        duration: "2",
        shiftTrip: [
            { shift: "Day", rate: "12" },
            { shift: "Night", rate: "13" }
        ],
        amount: "150.00"
    },
    {
        id: 2,
        category: "DG SET",
        manufacturer: "WIRTGEN",
        model: "TCM-180i",
        year: "16-12-2024",
        description: "22",
        equipments: "2",
        unit: "Hours",
        duration: "3",
        shiftTrip: [
            { shift: "Day", rate: "1000" }
        ],
        amount: "6000.00"
    }
];

const TestingScreen = () => {
    return (
        <Box sx={{ width: "100%", maxWidth: "1200px", overflowX: "auto", border: "1px solid #ccc", padding: "10px" }}>
            <TableContainer component={Paper}>
                <Table  aria-label="equipment table">
                    <TableHead>
                        <TableRow sx={{ backgroundColor: "#f0f0f0" }}>
                            <TableCell align="center">Sr. No</TableCell>
                            <TableCell align="center">Category</TableCell>
                            <TableCell align="center">Manufacturer</TableCell>
                            <TableCell align="center">Model</TableCell>
                            <TableCell style={{width:"50vw"}} align="center">Manufacture / Registration of Year</TableCell>
                            <TableCell align="center">Description</TableCell>
                            <TableCell align="center">Equipments</TableCell>
                            <TableCell align="center">Unit</TableCell>
                            <TableCell align="center">Duration</TableCell>
                            <TableCell align="center">Shift/Trip</TableCell>
                            <TableCell align="center">Rate</TableCell>
                            <TableCell align="center">Amount (INR)</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {equipmentData.map((item, index) => (
                            item.shiftTrip.map((trip, tripIndex) => (
                                <TableRow key={`${item.id}-${tripIndex}`}>
                                    {/* Render main row details only once */}
                                    {tripIndex === 0 && (
                                        <>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{index + 1}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.category}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.manufacturer}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.model}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.year}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.description}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.equipments}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.unit}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.duration}</TableCell>
                                            <TableCell rowSpan={item.shiftTrip.length} align="center">{item.shiftTrip.length > 1 ? 'Multiple' : trip.shift}</TableCell>
                                        </>
                                    )}
                                    <TableCell align="center">{trip.rate}</TableCell>
                                    {tripIndex === 0 && (
                                        <TableCell rowSpan={item.shiftTrip.length} align="center">{item.amount}</TableCell>
                                    )}
                                </TableRow>
                            ))
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default TestingScreen;
