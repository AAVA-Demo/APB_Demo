(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartTitle:'@'},
template:'<div class="chart-container"><h3>{{chartTitle}}</h3><canvas id="{{canvasId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
const canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chartInstance){chartInstance.destroy();}
if(scope.chartType==='category'){
const labels=newData.map(d=>d.category);
const data=newData.map(d=>d.amount);
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,plugins:{legend:{position:'bottom'}}}});
}else if(scope.chartType==='monthly'){
const labels=newData.map(d=>d.month);
const data=newData.map(d=>d.totalSpend);
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,plugins:{legend:{display:true}}}});
}else if(scope.chartType==='card'){
const labels=newData.map(d=>d.cardName);
const data=newData.map(d=>d.totalSpend);
chartInstance=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card-wise Spend',data:data,backgroundColor:'#4BC0C0'}]},options:{responsive:true,plugins:{legend:{display:false}}}});
}
},100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}
};
}]);
})();