(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="spendingChart" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
const ctx=document.getElementById('spendingChart');
if(chart){
chart.destroy();
}
const labels=newData.map(function(d){return d.month;});
const values=newData.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#3498db',backgroundColor:'rgba(52,152,219,0.2)',borderWidth:2,fill:true}]},
options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '₹'+value.toLocaleString();}}}],xAxes:[{ticks:{autoSkip:true,maxTicksLimit:12}}]}}
});
},100);
}
},true);
}
};
}]);
})();