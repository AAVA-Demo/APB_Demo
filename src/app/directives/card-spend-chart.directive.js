(function(){
'use strict';
angular.module('creditCardApp').directive('cardSpendChart',[function(){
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
var labels=data.map(function(d){return d.cardName;});
var amounts=data.map(function(d){return d.totalSpend;});
var ctx=element[0].getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{
label:'Card Spending',
data:amounts,
backgroundColor:'#4BC0C0'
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