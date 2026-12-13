(function(){
'use strict';
angular.module('analyticsModule').directive('trendChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'<'},template:'<canvas id="trendChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=[];
var amounts=[];
angular.forEach(newData,function(trend){
labels.push(trend.month);
amounts.push(trend.totalSpend);
});
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:amounts,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
},100);
}
});
}};
}]);
trendChart.$inject=['$timeout'];
})();