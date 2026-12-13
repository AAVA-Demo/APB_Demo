(function(){
'use strict';
angular.module('app.analytics')
.directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="spendingChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
var renderChart=function(data){
if(!data||data.length===0){
return;
}
var labels=data.map(function(d){return d.category;});
var amounts=data.map(function(d){return d.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:colors
}]
},
options:{
responsive:true,
legend:{position:'bottom'},
tooltips:{
callbacks:{
label:function(tooltipItem,data){
var label=data.labels[tooltipItem.index]||'';
var value=data.datasets[0].data[tooltipItem.index];
return label+': ₹'+value.toLocaleString();
}
}
}
}
});
};
scope.$watch('data',function(newData){
if(newData){
renderChart(newData);
}
},true);
scope.$on('updateChart',function(event,data){
renderChart(data);
});
}
};
}]);
})();