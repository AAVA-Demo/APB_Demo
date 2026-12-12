(function(){
'use strict';
angular.module('creditCardApp')
.directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'='},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
let chart=null;
scope.$watch('chartData',function(newData){
if(!newData||newData.length===0)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=newData.map(function(d){return d.category||d.month;});
const data=newData.map(function(d){return d.totalAmount||d.totalSpend;});
chart=new Chart(ctx,{
type:scope.chartType||'bar',
data:{
labels:labels,
datasets:[{label:'Amount ($)',data:data,backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();