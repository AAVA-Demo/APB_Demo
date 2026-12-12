(function(){
'use strict';
angular.module('transactionAnalytics').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><canvas id="trendChartCanvas"></canvas></div>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('data',function(newData){
if(newData && newData.length>0){
const labels=newData.map(function(d){return d.month;});
const amounts=newData.map(function(d){return d.totalSpend;});
const canvas=element.find('canvas')[0];
if(chart){
chart.destroy();
}
chart=new Chart(canvas,{
type:'line',
data:{
labels:labels,
datasets:[{label:'Monthly Spend',data:amounts,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]
},
options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:'Monthly Spend Trend'},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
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
}]);
})();