(function(){
'use strict';
angular.module('analytics').directive('categoryChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<div class="chart-container"><canvas id="categoryChart"></canvas></div>',link:function(scope,element,attrs){
let chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
const labels=newData.map(d=>d.category);
const values=newData.map(d=>d.totalSpend);
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{type:'doughnut',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false,legend:{position:'bottom'},tooltips:{callbacks:{label:function(tooltipItem,data){
const label=data.labels[tooltipItem.index];
const value=data.datasets[0].data[tooltipItem.index];
return label+': ₹'+value.toLocaleString('en-IN',{minimumFractionDigits:2});}}}}}); },true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
}]);
})();