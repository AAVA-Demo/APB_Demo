(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',spendingChart);
function spendingChart(){
return{restrict:'E',scope:{chartType:'@',chartData:'='},link:function(scope,element,attrs){
let chartInstance=null;
const canvas=document.createElement('canvas');
element.append(canvas);
const ctx=canvas.getContext('2d');
scope.$watch('chartData',function(newData){
if(newData){
renderChart(newData);
}
},true);
function renderChart(data){
if(chartInstance){
chartInstance.destroy();
}
const chartConfig={type:scope.chartType||'bar',data:{labels:data.labels||[],datasets:[{label:'Amount',data:data.data||[],backgroundColor:data.colors||['#36A2EB','#FF6384','#FFCE56','#4BC0C0','#9966FF','#FF9F40'],borderColor:'#fff',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:true,onClick:function(event,elements){
if(elements.length>0){
const index=elements[0]._index;
const label=data.labels[index];
scope.$apply(function(){
scope.$emit('chart:drillDown',{category:label,index:index});
});
}
}}};
chartInstance=new Chart(ctx,chartConfig);
}
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}
})();