(function(){
'use strict';
angular.module('creditCardApp').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element){
let chart=null;
scope.$watch('data',function(newData){
if(!newData||!newData.length)return;
const ctx=element.find('canvas')[0].getContext('2d');
if(chart)chart.destroy();
const labels=newData.map(function(d){return d.month;});
const values=newData.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
});
}
};
}]);
})();