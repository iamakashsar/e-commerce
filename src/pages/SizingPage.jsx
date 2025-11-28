import React from "react";

const SizingPage = () => (
  <div className="container py-5">
    <h1>Sizing Guide</h1>
    <p>Use this guide to select the correct size for your clothing and accessories.</p>
    <table className="table table-bordered mt-3">
      <thead>
        <tr>
          <th>Size</th>
          <th>Chest (inches)</th>
          <th>Waist (inches)</th>
          <th>Hip (inches)</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>S</td><td>34-36</td><td>28-30</td><td>34-36</td></tr>
        <tr><td>M</td><td>38-40</td><td>32-34</td><td>38-40</td></tr>
        <tr><td>L</td><td>42-44</td><td>36-38</td><td>42-44</td></tr>
        <tr><td>XL</td><td>46-48</td><td>40-42</td><td>46-48</td></tr>
      </tbody>
    </table>
  </div>
);

export default SizingPage;
