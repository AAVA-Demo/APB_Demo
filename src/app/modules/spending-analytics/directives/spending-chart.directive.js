(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('spendingChart',spendingChart);
spendingChart.$inject=['$timeout'];
function spendingChart($timeout){
return{restrict:'E',scope:{chartType:'=',chartData:'=',chartTitle:'='},template:'<div class="chart-container"><h4>{{chartTitle}}</h4><canvas id="spendingChart{{$id}}" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
const ctx=element.find('canvas')[0].getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
let chartConfig={};
if(scope.chartType==='pie'){
const labels=newData.map(c=>c.categoryName);
const data=newData.map(c=>c.totalAmount);
chartConfig={type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}};
}else if(scope.chartType==='line'){
const labels=newData.map(m=>m.month);
const data=newData.map(m=>m.totalSpend);
chartConfig={type:'line',data:{labels:labels,datasets:[{label:'Total Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}};
}
chartInstance=new Chart(ctx,chartConfig);
},100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}
})();