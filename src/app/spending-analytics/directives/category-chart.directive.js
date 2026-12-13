(function(){
'use strict';
angular.module('spendingAnalytics.module').directive('categoryChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><h3>Category-wise Spending</h3><canvas id="categoryChart"></canvas></div>',
link:function(scope,element,attrs){
let chart=null;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
scope.$watch('data',function(newData){
if(newData && newData.categoryBreakdown){
if(chart){
chart.destroy();
}
const labels=newData.categoryBreakdown.map(function(item){return item.category;});
const amounts=newData.categoryBreakdown.map(function(item){return item.amount;});
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{
type:'pie',
data:{
labels:labels,
datasets:[{
data:amounts,
backgroundColor:colors
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
legend:{position:'bottom'},
tooltips:{
callbacks:{
label:function(tooltipItem,data){
const label=data.labels[tooltipItem.index];
const value=data.datasets[0].data[tooltipItem.index];
const total=data.datasets[0].data.reduce(function(a,b){return a+b;},0);
const percentage=((value/total)*100).toFixed(1);
return label+': ₹'+value.toFixed(2)+' ('+percentage+'%)';
}
}
}
}
});
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();