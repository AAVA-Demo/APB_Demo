(function(){
'use strict';
angular.module('spendingInsights.module')
.directive('visualizationDirective',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="insightsChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
let chart=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
if(chart){
chart.destroy();
}
const chartType=scope.chartType||'bar';
const labels=newData.map(function(item){return item.category||item.month;});
const data=newData.map(function(item){return item.amount||item.totalSpend;});
chart=new Chart(ctx,{
type:chartType,
data:{
labels:labels,
datasets:[{
label:'Spending',
data:data,
backgroundColor:'#36A2EB'
}]
},
options:{
responsive:true,
scales:{yAxes:[{ticks:{beginAtZero:true}}]},
onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=labels[index];
scope.$apply(function(){
scope.$parent.drillDown(category);
});
}
}
}
});
});
}
};
});
})();