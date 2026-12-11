(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartTitle:'@'},
template:'<div class="chart-container"><h4>{{chartTitle}}</h4><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(!newData)return;
const canvas=element.find('canvas')[0];
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
if(scope.chartType==='category'){
const labels=newData.map(d=>d.category);
const data=newData.map(d=>d.totalAmount);
const backgroundColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chartInstance=new Chart(ctx,{type:'doughnut',data:{labels:labels,datasets:[{data:data,backgroundColor:backgroundColors}]},options:{responsive:true,maintainAspectRatio:true,legend:{position:'right'}}});
}else if(scope.chartType==='trend'){
const labels=newData.map(d=>d.month);
const data=newData.map(d=>d.totalSpend);
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}});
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