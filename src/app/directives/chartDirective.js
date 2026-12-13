(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'A',
scope:{chartData:'='},
link:function(scope,element){
var chart=null;
function renderChart(){
if(!scope.chartData||scope.chartData.length===0)return;
var ctx=element[0].getContext('2d');
var labels=scope.chartData.map(function(item){return item.categoryName;});
var data=scope.chartData.map(function(item){return item.totalSpend;});
if(chart)chart.destroy();
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,legend:{position:'bottom'}}});
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
});
}
};
}]).directive('monthlyChart',['$timeout',function($timeout){
return{
restrict:'A',
scope:{chartData:'='},
link:function(scope,element){
var chart=null;
function renderChart(){
if(!scope.chartData||scope.chartData.length===0)return;
var ctx=element[0].getContext('2d');
var labels=scope.chartData.map(function(item){return item.month;});
var data=scope.chartData.map(function(item){return item.totalSpend;});
if(chart)chart.destroy();
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
});
}
};
}]).directive('cardChart',['$timeout',function($timeout){
return{
restrict:'A',
scope:{chartData:'='},
link:function(scope,element){
var chart=null;
function renderChart(){
if(!scope.chartData||scope.chartData.length===0)return;
var ctx=element[0].getContext('2d');
var labels=scope.chartData.map(function(item){return item.cardId;});
var data=scope.chartData.map(function(item){return item.totalSpend;});
if(chart)chart.destroy();
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card Spend',data:data,backgroundColor:'#4BC0C0'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
});
}
};
}]);
})();