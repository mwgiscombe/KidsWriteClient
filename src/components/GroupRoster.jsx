import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { useSelector } from "react-redux";

function GroupRoster() {
    const currentGroup = useSelector((state) => state.group.currentGroup);
  
    if (!currentGroup || !currentGroup.members) {
      return <p>Loading roster…</p>;
    }
  
    return (
      <div className="bg-white rounded shadow p-4 m-3 justify-content-center align-items-center d-flex flex-column">
        <h2>Group Roster</h2>
  
        {currentGroup.members.map((member) => (
          <div key={member._id}>
            Username: {member.userName} | Name: {member.name} | Password: {member.name}123<hr />
          </div>
        ))}
      </div>
    );
  }

export default function Page() {
  const printRef = useRef();
  const handlePrint = useReactToPrint({
    contentRef: printRef,
  });

  return (
    <>
      <div ref={printRef}>
        <GroupRoster />
      </div>

    
    </>
  );
}
