(function(){
'use strict';
angular.module('creditCardApp').directive('categorySpendChart',[function(){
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
var labels=data.map(function(d){return d.category;});
var amounts=data.map(function(d){return d.totalAmount;});
var ctx=element[0].getContext('2d');
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'doughnut',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'right'}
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