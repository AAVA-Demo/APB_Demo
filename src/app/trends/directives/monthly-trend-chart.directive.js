(function(){
'use strict';
angular.module('trendsModule').directive('monthlyTrendChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="monthlyTrendChart"></canvas>',link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.monthlySpends){
var sorted=newData.monthlySpends.sort(function(a,b){return a.month.localeCompare(b.month);});
var labels=sorted.map(function(m){return m.month;});
var data=sorted.map(function(m){return m.totalSpend;});
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#4BC0C0',backgroundColor:'rgba(75,192,192,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();