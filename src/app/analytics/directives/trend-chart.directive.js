(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('trendChart',[function(){
return{
restrict:'E',scope:{data:'='},template:'<div class="chart-container"><h4>Card-Wise Spend Analysis</h4><canvas id="trendChart"></canvas></div>',link:function(scope,element){
var canvas=element.find('canvas')[0];
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(d){return d.cardName||d.cardId;});
var values=newData.map(function(d){return d.totalSpend;});
if(chart){
chart.destroy();
}
var ctx=canvas.getContext('2d');
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Total Spend',data:values,backgroundColor:'rgba(54,162,235,0.5)',borderColor:'rgb(54,162,235)',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}});
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();