(function(){
'use strict';
angular.module('creditCardApp').directive('spendingTrend',['$timeout',function($timeout){
return{
restrict:'E',
scope:{trendData:'='},
template:'<canvas id="trendChart" width="400" height="200"></canvas>',
link:function(scope,element){
var chart=null;
scope.$watch('trendData',function(newData){
if(!newData||newData.length===0)return;
$timeout(function(){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(item){return item.month;});
var data=newData.map(function(item){return item.amount;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:data,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
}
});
},100);
});
}
};
}]);
})();