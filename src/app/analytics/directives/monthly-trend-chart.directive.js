(function(){
'use strict';
angular.module('spendingAnalytics').directive('monthlyTrendChart',monthlyTrendChart);
function monthlyTrendChart(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="monthlyTrendCanvas" width="400" height="200"></canvas>',
link:function(scope,element){
let chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
renderChart(newData);
}
},true);
function renderChart(data){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=data.map(function(d){return d.month;});
const values=data.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:values,
borderColor:'rgba(75,192,192,1)',
backgroundColor:'rgba(75,192,192,0.2)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
}
});
}
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}
})();