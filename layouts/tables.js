const layouts = {
stdtable: `
<table>
    <tr>
      <td></td>
      <th class="group">1</th>
      <th class="group">2</th>
      <th class="group">3</th>
      <th class="group">4</th>
      <th class="group">5</th>
      <th class="group">6</th>
      <th class="group">7</th>
      <th class="group">8</th>
      <th class="group">9</th>
      <th class="group">10</th>
      <th class="group">11</th>
      <th class="group">12</th>
      <th class="group">13</th>
      <th class="group">14</th>
      <th class="group">15</th>
      <th class="group">16</th>
      <th class="group">17</th>
      <th class="group">18</th>
      <td></td>
    </tr>
    <tr>
      <td></td>
      <th class="group">IA</th>
      <th class="group">IIA</th>
      <th class="group">IIIB</th>
      <th class="group">IVB</th>
      <th class="group">VB</th>
      <th class="group">VIB</th>
      <th class="group">VIIB</th>
      <th colspan="3" class="group">VIIIB</th>
      <th class="group">IB</th>
      <th class="group">IIB</th>
      <th class="group">IIIA</th>
      <th class="group">IVA</th>
      <th class="group">VA</th>
      <th class="group">VIA</th>
      <th class="group">VIIA</th>
      <th class="group">VIIIA</th>
      <td></td>
    </tr>
  <tr>
    <th class="period">1</th> {1}
    <td></td>
    <td></td>
    <td colspan="8" rowspan="2" id="info"></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {2}
    <th class="filling">1s</th>
  </tr>
  <tr>
    <th class="period">2</th> {3} {4}
    <td></td>
    <td></td> {5} {6} {7} {8} {9} {10}
    <th class="filling">2s&#8211;2p</th>
  </tr>
  <tr>
    <th class="period">3</th> {11} {12}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {13} {14} {15} {16} {17}
    {18}
    <th class="filling">3s&#8211;3p</th>
  </tr>
  <tr>
    <th class="period">4</th> {19} {20} {21} {22} {23} {24} {25} {26} {27} {28} {29} {30} {31} {32} {33} {34} {35} {36}
    <th class="filling">4s&#8211;3d&#8211;4p</th>
  </tr>
  <tr>
    <th class="period">5</th> {37} {38} {39} {40} {41} {42} {43} {44} {45} {46} {47} {48} {49} {50} {51} {52} {53} {54}
    <th class="filling">5s&#8211;4d&#8211;5p</th>
  </tr>
  <tr>
    <th class="period">6</th> {55} {56}
    <td class="lanthanides">*</td> {72} {73} {74} {75} {76} {77} {78} {79} {80} {81} {82} {83} {84} {85} {86}
    <th class="filling">6s&#8211;5d&#8211;6p</th>
  </tr>
  <tr>
    <th class="period">7</th> {87} {88}
    <td class="actinides">**</td> {104} {105} {106} {107} {108} {109} {110} {111}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <th class="filling">7s&#8211;6d</th>
  </tr>
</table>
<table>
  <tr>
  	<td class="lanthanides">*</td> {57} {58} {59} {60} {61} {62} {63} {64} {65} {66} {67} {68} {69} {70} {71}
    <th class="filling">4f</th>
  </tr>
  <tr>
    <td class="actinides">**</td> {89} {90} {91} {92} {93} {94} {95} {96} {97} {98} {99} {100} {101} {102} {103}
    <th class="filling">5f</th>
  </tr>
</table>
`,
widetable: `
<table>
    <tr>
      <td></td>
      <th class="group">1</th>
      <th class="group">2</th>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <td></td>
      <th class="group">3</th>
      <th class="group">4</th>
      <th class="group">5</th>
      <th class="group">6</th>
      <th class="group">7</th>
      <th class="group">8</th>
      <th class="group">9</th>
      <th class="group">10</th>
      <th class="group">11</th>
      <th class="group">12</th>
      <th class="group">13</th>
      <th class="group">14</th>
      <th class="group">15</th>
      <th class="group">16</th>
      <th class="group">17</th>
      <th class="group">18</th>
      <td></td>
    </tr>
  <tr>
    <th class="period">1</th> {1}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {2}
    <th class="filling">1s</th>
  </tr>
  <tr>
    <th class="period">2</th> {3} {4}
    <td></td>
    <td></td>
    <td colspan="10" rowspan="2" id="info"></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {5} {6} {7} {8} {9} {10}
    <th class="filling">2s&#8211;2p</th>
  </tr>
  <tr>
    <th class="period">3</th> {11} {12}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {13} {14} {15} {16} {17} {18}
    <th class="filling">3s&#8211;3p</th>
  </tr>
  <tr>
    <th class="period">4</th> {19} {20}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {21} {22} {23} {24} {25} {26} {27} {28} {29} {30} {31} {32} {33} {34} {35} {36}
    <th class="filling">4s&#8211;3d&#8211;4p</th>
  </tr>
  <tr>
    <th class="period">5</th> {37} {38}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {39} {40} {41} {42} {43} {44} {45} {46} {47} {48} {49} {50} {51} {52} {53} {54}
    <th class="filling">5s&#8211;4d&#8211;5p</th>
  </tr>
  <tr>
    <th class="period">6</th> {55} {56} {57} {58} {59} {60} {61} {62} {63} {64} {65} {66} {67} {68} {69} {70} {71} {72} {73} {74} {75} {76} {77} {78} {79} {80} {81} {82} {83} {84} {85} {86}
    <th class="filling">6s&#8211;4f&#8211;5d&#8211;6p</th>
  </tr>
  <tr>
    <th class="period">7</th> {87} {88} {89} {90} {91} {92} {93} {94} {95} {96} {97} {98} {99} {100} {101} {102} {103} {104} {105} {106} {107} {108} {109} {110} {111}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <th class="filling">7s&#8211;5f&#8211;6d</th>
  </tr>
</table>
`,
phystable: `
<table>
  <tr>
    <th class="filling">1s</th>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {1} {2}
  </tr>
  <tr>
    <th class="filling">2s</th>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {3} {4}
  </tr>
  <tr>
    <th class="filling">2p&#8211;3s</th>
    <td></td>
    <td></td>
    <td colspan="10" rowspan="2" id="info"></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {5} {6} {7} {8} {9} {10} {11} {12}
  </tr>
  <tr>
    <th class="filling">3p&#8211;4s</th>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {13} {14} {15} {16} {17} {18} {19} {20}
  </tr>
  <tr>
    <th class="filling">3d&#8211;4p&#8211;5s</th>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {21} {22} {23} {24} {25} {26} {27} {28} {29} {30} {31} {32} {33} {34} {35} {36} {37} {38}
  </tr>
  <tr>
    <th class="filling">4d&#8211;5p&#8211;6s</th>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td> {39} {40} {41} {42} {43} {44} {45} {46} {47} {48} {49} {50} {51} {52} {53} {54} {55} {56}
  </tr>
  <tr>
    <th class="filling">4f&#8211;5d&#8211;6p&#8211;7s</th> {57} {58} {59} {60} {61} {62} {63} {64} {65} {66} {67} {68} {69} {70} {71} {72} {73} {74} {75} {76} {77} {78} {79} {80} {81} {82} {83} {84} {85} {86} {87} {88}
  </tr>
  <tr>
    <th class="filling">5f&#8211;6d&#8211;7p&#8211;8s</th> {89} {90} {91} {92} {93} {94} {95} {96} {97} {98} {99} {100} {101} {102} {103} {104} {105} {106} {107} {108} {109} {110} {111}
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
    <td></td>
  </tr>
</table>
`,
shorttable: `
<table>
    <tr>
      <td></td>
      <td></td>
      <th colspan="2" class="group">I</th>
      <th colspan="2" class="group">II</th>
      <th colspan="2" class="group">III</th>
      <th colspan="2" class="group">IV</th>
      <th colspan="2" class="group">V</th>
      <th colspan="2" class="group">VI</th>
      <th colspan="2" class="group">VII</th>
      <th colspan="4" class="group">VIII</th>
    </tr>
    <tr>
    	<td></td>
    	<td></td>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th class="group">B</th>
    	<th class="group">A</th>
    	<th colspan="3" class="group">B</th>
   	</tr>
  <tr>
    <th class="period">1</th> 
    <th class="period">I</th> {1}
    <td></td>
    <td colspan="11" id="info"></td>
    <td></td> {2}
    <td></td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <th class="period">2</th> 
    <th class="period">II</th> {3}
    <td></td> {4}
    <td></td> {5}
    <td></td> {6}
    <td></td> {7}
    <td></td> {8}
    <td></td> {9}
    <td></td> {10}
    <td></td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <th class="period">3</th> 
    <th class="period">III</th> {11}
    <td></td> {12}
    <td></td> {13}
    <td></td> {14}
    <td></td> {15}
    <td></td> {16}
    <td></td> {17}
    <td></td> {18}
    <td></td>
    <td></td>
    <td></td>
  </tr>
  <tr>
    <th rowspan="2" class="period">4</th> 
    <th class="period">IV</th> {19}
    <td></td> {20}
    <td></td>
    <td></td> {21}
    <td></td> {22}
    <td></td> {23}
    <td></td> {24}
    <td></td> {25}
    <td></td> {26} {27} {28}
  </tr>
  <tr>
    <th class="period">V</th>
  	<td></td> {29}
  	<td></td> {30} {31}
  	<td></td> {32}
  	<td></td> {33}
  	<td></td> {34}
  	<td></td> {35}
  	<td></td> {36}
  	<td></td>
  	<td></td>
  	<td></td>
  </tr>
  
  <tr>
    <th rowspan="2" class="period">5</th> 
    <th class="period">VI</th> {37}
    <td></td> {38}
    <td></td>
    <td></td> {39}
    <td></td> {40}
    <td></td> {41}
    <td></td> {42}
    <td></td> {43}
    <td></td> {44} {45} {46}
  </tr>
  <tr>
    <th class="period">VII</th>
  	<td></td> {47}
  	<td></td> {48} {49}
  	<td></td> {50}
  	<td></td> {51}
  	<td></td> {52}
  	<td></td> {53}
  	<td></td> {54}
  	<td></td>
  	<td></td>
  	<td></td>
  </tr>
  <tr>
    <th rowspan="2" class="period">6</th> 
    <th class="period">VIII</th> {55}
    <td></td> {56}
    <td></td>
    <td></td>
    <td class="lanthanides">*</td>
    <td></td> {72}
    <td></td> {73}
    <td></td> {74}
    <td></td> {75}
    <td></td> {76} {77} {78}
  </tr>
  <tr>
    <th class="period">IX</th>
  	<td></td> {79}
  	<td></td> {80} {81}
  	<td></td> {82}
  	<td></td> {83}
  	<td></td> {84}
  	<td></td> {85}
  	<td></td> {86}
  	<td></td>
  	<td></td>
  	<td></td>
  </tr>
  <tr>
    <th rowspan="2" class="period">7</th> 
    <th class="period">X</th> {87}
    <td></td> {88}
    <td></td>
    <td></td>
    <td class="actinides">**</td>
    <td></td> {104}
    <td></td> {105}
    <td></td> {106}
    <td></td> {107}
    <td></td> {108} {109} {110}
  </tr>
  <tr>
    <th class="period">XI</th>
  	<td></td> {111}
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  	<td></td>
  </tr>
</table>
<table>
  <tr>
    <td class="lanthanides">*</td> {57} {58} {59} {60} {61} {62} {63} {64} {65} {66} {67} {68} {69} {70} {71}
    <th class="filling">4f</th>
  </tr>
  <tr>
    <td class="actinides">**</td> {89} {90} {91} {92} {93} {94} {95} {96} {97} {98} {99} {100} {101} {102} {103}
    <th class="filling">5f</th>
  </tr>
</table>
`
};
