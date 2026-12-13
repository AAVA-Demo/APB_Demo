(function(){
'use strict';
angular.module('trendsModule').directive('cardComparisonChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="cardComparisonChart"></canvas>',link:function(scope,element){
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.cardWiseSpends){
var labels=newData.cardWiseSpends.map(function(c){return c.cardName;});
var data=newData.cardWiseSpends.map(function(c){return c.totalSpend;});
var ctx=element.find('canvas')[0].getContext('2d');
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Total Spend by Card',data:data,backgroundColor:'#FF9F40'}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
}]);
})();