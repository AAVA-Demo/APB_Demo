(function(){
'use strict';
angular.module('analyticsModule')
.directive('cardComparison',['analyticsService',function(analyticsService){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="cardComparisonChart" width="400" height="200"></canvas>',
link:function(scope,element){
var ctx=element.find('canvas')[0].getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.cardName;});
var values=newData.map(function(item){return item.totalSpend;});
if(chart){chart.destroy();}
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card Spend',data:values,backgroundColor:'#4BC0C0'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
});
}
};
}]);
})();