(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('monthlyTrendChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><canvas id="monthlyTrendChart"></canvas></div>',
link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(d){return d.month;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]
},
options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
if(typeof Hammer!=='undefined'){
var hammer=new Hammer(element.find('canvas')[0]);
hammer.on('swipe',function(ev){
console.log('Chart swiped');
});
}
}
});
}
};
});
})();