(function(){
'use strict';
angular.module('creditCard.insights').directive('analyticsChart',analyticsChart);
analyticsChart.$inject=['$timeout'];
function analyticsChart($timeout){
return{restrict:'E',scope:{data:'=',type:'@',title:'@'},template:'<div class="chart-container"><h4>{{title}}</h4><canvas id="{{chartId}}" width="400" height="200"></canvas></div>',link:function(scope,element){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('data',function(newData){
if(newData){$timeout(()=>renderChart(newData),100);}
});
function renderChart(data){
const canvas=document.getElementById(scope.chartId);
if(!canvas){return;}
const ctx=canvas.getContext('2d');
if(chartInstance){chartInstance.destroy();}
if(scope.type==='category'){
const labels=data.map(d=>d.category);
const values=data.map(d=>d.totalAmount);
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:scope.title}}});
}else if(scope.type==='monthly'){
const labels=data.map(d=>d.month);
const values=data.map(d=>d.totalSpend);
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]},title:{display:true,text:scope.title}}});
}
}
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}
})();