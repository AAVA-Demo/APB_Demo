(function(){
'use strict';
angular.module('spendingAnalytics.module').directive('trendChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><h3>Monthly Spend Trends</h3><canvas id="trendChart"></canvas></div>',
link:function(scope,element,attrs){
let chart=null;
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
scope.$watch('data',function(newData){
if(newData && newData.monthlyTrend){
if(chart){
chart.destroy();
}
const labels=newData.monthlyTrend.map(function(item){return item.month;});
const amounts=newData.monthlyTrend.map(function(item){return item.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:amounts,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true,
tension:0.4
}]
},
options:{
responsive:true,
maintainAspectRatio:true,
scales:{
yAxes:[{
ticks:{
beginAtZero:true,
callback:function(value){
return '₹'+value.toFixed(0);
}
}
}]
},
tooltips:{
callbacks:{
label:function(tooltipItem){
return 'Spend: ₹'+tooltipItem.yLabel.toFixed(2);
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