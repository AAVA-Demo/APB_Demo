(function(){
'use strict';
angular.module('transaction.analytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',onClick:'='},
template:'<canvas id="categoryChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
let chartInstance=null;
function renderChart(){
if(!scope.chartData||scope.chartData.length===0)return;
const labels=scope.chartData.map(c=>c.category);
const data=scope.chartData.map(c=>c.totalAmount);
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chartInstance){
chartInstance.destroy();
}
chartInstance=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=labels[index];
if(scope.onClick){
scope.onClick(category);
scope.$apply();
}
}
}
}
});
}
scope.$watch('chartData',function(newVal){
if(newVal){
renderChart();
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();