(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{restrict:'A',scope:{data:'=',onCategorySelected:'&'},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(item){return item.category;});
var values=newData.map(function(item){return item.totalSpend;});
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Total Spend',data:values,backgroundColor:'#36A2EB'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]},onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.$apply(function(){
scope.onCategorySelected({category:category});
});
}
}}});
}
},true);
}};
}]);
})();