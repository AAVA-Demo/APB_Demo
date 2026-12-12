(function(){
'use strict';
angular.module('creditCardApp').directive('monthlyTrendChart',[function(){
return{
restrict:'A',
scope:{chartData:'='},
link:function(scope,element,attrs){
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
renderChart(newData);
}
},true);
function renderChart(data){
var labels=data.map(function(d){return d.month;});
var amounts=data.map(function(d){return d.totalSpend;});
var ctx=element[0].getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:amounts,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{
yAxes:[{ticks:{beginAtZero:true}}]
}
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
}]);
})();