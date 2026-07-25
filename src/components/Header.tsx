type HeaderProps = {
  balance: number;
};

function Header({ balance }: HeaderProps) {
  return (
    <>
      <h1 id="hader">Blackjack</h1>
      <div id="balance-box">${balance}</div>
      <hr />
    </>
  );
}

export default Header;