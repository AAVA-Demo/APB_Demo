(function(){
'use strict';
angular.module('app.analytics').directive('spendTrendChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{trendData:'='},
template:'<canvas id="trendChart"></canvas>',
link:function(scope,element,attrs){
let chart=null;
scope.$watch('trendData',function(newVal){
if(!newVal||newVal.length===0)return;
$timeout(function(){
const ctx=element.find('canvas')[0].getContext('2d');
const labels=newVal.map(function(t){return t.month;});
const data=newVal.map(function(t){return t.totalSpend;});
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
borderColor:'#007bff',
backgroundColor:'rgba(0,123,255,0.1)',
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
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();