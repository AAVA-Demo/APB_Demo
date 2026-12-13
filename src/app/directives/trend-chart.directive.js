(function(){
'use strict';
angular.module('creditCardApp').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpent;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:values,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{
yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value.toFixed(2);}}}]
},
legend:{display:true,position:'top'}
}
});
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();