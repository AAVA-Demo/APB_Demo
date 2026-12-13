(function(){
'use strict';
angular.module('creditCard.analytics').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',scope:{data:'<'},template:'<canvas id="categoryChart" width="400" height="400"></canvas>',link:function(scope,element,attrs){
let chartInstance=null;
const renderChart=function(){
if(chartInstance){
chartInstance.destroy();
}
const canvas=element.find('canvas')[0];
if(!canvas)return;
const ctx=canvas.getContext('2d');
const labels=scope.data.map(d=>d.category);
const values=scope.data.map(d=>d.totalAmount);
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chartInstance=new Chart(ctx,{type:'doughnut',data:{labels:labels,datasets:[{data:values,backgroundColor:colors,borderWidth:1}]},options:{responsive:true,maintainAspectRatio:true,plugins:{legend:{position:'bottom'},tooltip:{callbacks:{label:function(context){
const label=context.label||'';
const value=context.parsed||0;
const percentage=scope.data[context.dataIndex].percentage.toFixed(1);
return`${label}: $${value.toFixed(2)} (${percentage}%)`;
}}}}}});
};
scope.$watch('data',function(newVal){
if(newVal&&newVal.length>0){
$timeout(renderChart,100);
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