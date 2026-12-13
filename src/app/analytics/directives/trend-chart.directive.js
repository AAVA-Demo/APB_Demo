(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="trendChart"></canvas>',link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.monthlyTrends){
var sorted=newData.monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
var labels=sorted.map(function(m){return m.month;});
var data=sorted.map(function(m){return m.totalSpend;});
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();