(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'=',chartType:'@'},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
const labels=newData.map(d=>d.category||d.month);
const values=newData.map(d=>d.totalAmount||d.totalSpend);
const chartConfig={
type:scope.chartType||'bar',
data:{
labels:labels,
datasets:[{
label:'Amount ($)',
data:values,
backgroundColor:'rgba(52,152,219,0.6)',
borderColor:'rgba(52,152,219,1)',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
scales:{
yAxes:[{ticks:{beginAtZero:true}}]
}
}
};
chartInstance=new Chart(ctx,chartConfig);
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();