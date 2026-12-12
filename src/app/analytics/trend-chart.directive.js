(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('trendChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="trendChart"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(!newData||!newData.length){return}
var labels=newData.map(function(m){return m.month});
var amounts=newData.map(function(m){return m.totalAmount});
if(chart){chart.destroy()}
chart=new Chart(ctx,{
type:'line',
data:{
labels:labels,
datasets:[{
label:'Monthly Spend',
data:amounts,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
},
options:{responsive:true,maintainAspectRatio:true,title:{display:true,text:'Monthly Spend Trends'},scales:{yAxes:[{ticks:{beginAtZero:true}}]}}
});
});
}
};
}]);
})();